<?php
declare(strict_types=1);

final class Lodging
{
    const CATEGORIES = ['hotel', 'riad', 'guesthouse', 'hostel', 'resort', 'ecolodge', 'surf-house', 'apartment', 'villa', 'camping'];
    const ICONS = ['wifi', 'waves', 'car', 'utensils', 'air-vent', 'tv', 'coffee', 'bath', 'dumbbell', 'plane', 'sunset', 'trees', 'bed-double', 'map-pin', 'phone', 'calendar-days', 'users'];

    public function __construct(private PDO $db) {}

    private function run(string $sql, array $args = []): PDOStatement
    {
        $query = $this->db->prepare($sql);
        $query->execute($args);
        return $query;
    }

    private function reject(string $reason = 'invalid_data', int $status = 422): never
    {
        throw new DomainException($reason, $status);
    }

    private function row(string $sql, array $args): array
    {
        return $this->run($sql, $args)->fetch() ?: $this->reject('not_found', 404);
    }

    private function text(array $input, string $key, int $max, bool $required = true): string
    {
        $value = $input[$key] ?? '';
        if (!is_string($value) || preg_match('/[\x00-\x1f\x7f]/u', str_replace(["\n", "\r", "\t"], '', $value))) {
            $this->reject();
        }
        $value = trim($value);
        if (($required && $value === '') || preg_match_all('/./us', $value) > $max) {
            $this->reject(match ($key) {
                'customer_name' => 'customer_name',
                'customer_phone' => 'phone',
                default => 'invalid_data',
            });
        }
        return $value;
    }

    private function integer(mixed $value, int $min = 1, int $max = 4294967295, string $error = 'invalid_data'): int
    {
        if ((!is_int($value) && !is_string($value)) || !ctype_digit((string)$value)
            || $value < $min || $value > $max) {
            $this->reject($error);
        }
        return (int)$value;
    }

    private function decimal(mixed $value, bool $rate = false): string
    {
        if ((!is_string($value) && !is_int($value) && !is_float($value))
            || !preg_match('/^\d{1,7}(?:\.\d{1,2})?$/D', (string)$value)
            || ($rate ? $value > 100 : $value <= 0)) {
            $this->reject();
        }
        return (string)$value;
    }

    private function phone(string $value): string
    {
        $value = str_replace([' ', '-', '(', ')', '.'], '', $value);
        $value = preg_replace('/^0([5-7]\d{8})$/D', '+212$1', $value);
        if (str_starts_with($value, '00')) {
            $value = '+' . substr($value, 2);
        }
        if (!preg_match('/^\+[1-9]\d{7,14}$/D', $value) || (str_starts_with($value, '+212') && !preg_match('/^\+212[5-7]\d{8}$/D', $value))) {
            $this->reject('phone');
        }
        return $value;
    }

    private function image(mixed $value): string
    {
        if (is_string($value) && preg_match('~^/uploads/[a-f0-9]{32}\.(?:jpg|png|webp)$~D', $value)
            && is_file(dirname(__DIR__) . $value)) {
            return $value;
        }
        $this->reject('image');
    }

    private function gallery(array $data, bool $hasCover = false): string
    {
        $photos = $data['gallery'] ?? null;
        if (!is_array($photos) || (!$photos && !$hasCover) || count($photos) > 15) {
            $this->reject('image');
        }
        return json_encode(array_values(array_unique(array_map($this->image(...), $photos))), JSON_THROW_ON_ERROR);
    }

    private function choice(array $data, string $key, array $choices): string
    {
        $value = $data[$key] ?? '';
        if (!in_array($value, $choices, true)) {
            $this->reject();
        }
        return $value;
    }

    private function coordinate(array $data, string $key, int $max): ?string
    {
        $value = $data[$key] ?? '';
        if ($value === '') {
            return null;
        }
        if (!is_numeric($value) || !is_finite((float)$value) || abs((float)$value) > $max) {
            $this->reject();
        }
        return (string)$value;
    }

    private function time(array $data, string $key): string
    {
        $value = $this->text($data, $key, 8);
        if (!preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/D', $value)) {
            $this->reject();
        }
        return $value;
    }

    private function write(string $table, int $id, array $values): int
    {
        $set = implode(',', array_map(fn($key) => "$key=?", array_keys($values)));
        if ($id) {
            $this->run("UPDATE $table SET $set WHERE id=?", [...array_values($values), $id]);
            return $id;
        }
        $this->run("INSERT INTO $table SET $set", array_values($values));
        return (int)$this->db->lastInsertId();
    }

    private function attach(string $kind, int $id, mixed $amenities): void
    {
        if (!is_array($amenities) || count($amenities) > 250) {
            $this->reject();
        }
        $ids = array_unique(array_map(fn($value) => $this->integer($value), $amenities));
        $this->run("DELETE FROM {$kind}_amenity WHERE {$kind}_id=?", [$id]);
        foreach ($ids as $amenity) {
            $this->run("INSERT INTO {$kind}_amenity VALUES (?,?)", [$id, $amenity]);
        }
    }

    private function decorate(array $rows, string $kind): array
    {
        if (!$rows) {
            return [];
        }
        $ids = array_column($rows, 'id');
        $marks = implode(',', array_fill(0, count($ids), '?'));
        $links = [];
        foreach ($this->run("SELECT {$kind}_id AS owner, amenity_id FROM {$kind}_amenity WHERE {$kind}_id IN ($marks)", $ids) as $link) {
            $links[$link['owner']][] = (int)$link['amenity_id'];
        }
        foreach ($rows as &$row) {
            $row['gallery'] = json_decode($row['gallery'], true, 512, JSON_THROW_ON_ERROR);
            if ($kind === 'hotel') {
                $row['cover_image'] ??= $row['gallery'][0] ?? null;
            }
            $row['amenity_ids'] = $links[$row['id']] ?? [];
        }
        return $rows;
    }

    public function hotels(array $query): array
    {
        $destination = isset($query['destination_id']) ? $this->integer($query['destination_id']) : null;
        $filter = $destination === null ? '' : ' AND d.id=?';
        $hotels = $this->decorate($this->run(
            "SELECT h.id,h.destination_id,h.name,h.name_fr,h.name_ar,h.description,h.description_fr,h.description_ar,
                    h.category,h.stars,h.gallery,h.cover_image,
                    (SELECT MIN(r.price_per_night) FROM rooms r
                     WHERE r.hotel_id=h.id AND r.availability_status='available' AND r.archived_at IS NULL) AS price_per_night,
                    d.name AS destination_name,d.fr AS destination_fr,d.ar AS destination_ar,d.slug AS destination_slug
             FROM hotels h JOIN destinations d ON d.id=h.destination_id
             WHERE d.published=1 AND h.published=1 AND h.archived_at IS NULL$filter ORDER BY h.name,h.id",
            $destination === null ? [] : [$destination]
        )->fetchAll(), 'hotel');
        return ['hotels' => $hotels, 'amenities' => $this->amenitiesFor($hotels)];
    }

    private function amenitiesFor(array $rows): array
    {
        $ids = array_values(array_unique(array_merge([], ...array_column($rows, 'amenity_ids'))));
        $marks = implode(',', array_fill(0, count($ids), '?'));
        return $ids ? $this->run(
            "SELECT id,name,name_fr,name_ar,description,description_fr,description_ar,category,icon,image
             FROM amenities WHERE id IN ($marks) ORDER BY category,name", $ids
        )->fetchAll() : [];
    }

    public function hotel(array $query): array
    {
        $id = $this->integer($query['id'] ?? null);
        $hotel = $this->row(
            'SELECT h.id,h.destination_id,h.name,h.name_fr,h.name_ar,h.description,h.description_fr,h.description_ar,
                    h.category,h.stars,h.address,h.phone,h.whatsapp,h.email,h.latitude,h.longitude,h.check_in_time,h.check_out_time,
                    h.cancellation_policy,h.cancellation_policy_fr,h.cancellation_policy_ar,h.gallery,h.cover_image,
                    d.name AS destination_name,d.fr AS destination_fr,d.ar AS destination_ar,d.slug AS destination_slug
             FROM hotels h JOIN destinations d ON d.id=h.destination_id
             WHERE h.id=? AND d.published=1 AND h.published=1 AND h.archived_at IS NULL', [$id]
        );
        $hotel = $this->decorate([$hotel], 'hotel')[0];
        $rooms = $this->decorate($this->run(
            "SELECT id,hotel_id,name,type,description,description_fr,description_ar,price_per_night,capacity,quantity,availability_status,gallery
             FROM rooms WHERE hotel_id=? AND archived_at IS NULL AND availability_status='available' ORDER BY price_per_night,id", [$id]
        )->fetchAll(), 'room');
        $hotel['price_per_night'] = $rooms[0]['price_per_night'] ?? null;
        $amenities = $this->amenitiesFor([$hotel, ...$rooms]);
        return compact('hotel', 'rooms', 'amenities');
    }

    public function administration(): array
    {
        return [
            'hotels' => $this->decorate($this->run('SELECT * FROM hotels WHERE archived_at IS NULL ORDER BY name,id')->fetchAll(), 'hotel'),
            'rooms' => $this->decorate($this->run('SELECT r.* FROM rooms r JOIN hotels h ON h.id=r.hotel_id WHERE r.archived_at IS NULL AND h.archived_at IS NULL ORDER BY r.name,r.id')->fetchAll(), 'room'),
            'amenities' => $this->run('SELECT * FROM amenities ORDER BY category,name')->fetchAll(),
            'providers' => $this->run('SELECT * FROM providers ORDER BY name,id')->fetchAll(),
        ];
    }

    public function save(array $data): array
    {
        $kind = $this->choice($data, 'kind', ['hotels', 'rooms', 'amenities', 'providers']);
        $id = $this->integer($data['id'] ?? 0, 0);
        $action = $this->choice($data + ['action' => 'save'], 'action', ['save', 'remove', 'publish', 'hide']);
        if (($action !== 'save' && !$id)
            || (in_array($action, ['publish', 'hide'], true) && $kind !== 'hotels')
            || ($action === 'remove' && $kind === 'providers')) {
            $this->reject();
        }
        $this->db->beginTransaction();
        $room = null;
        if ($kind === 'rooms') {
            $hotelId = $id
                ? $this->row('SELECT hotel_id FROM rooms WHERE id=?', [$id])['hotel_id']
                : $this->integer($data['hotel_id'] ?? null);
            $this->row('SELECT id FROM hotels WHERE id=? AND archived_at IS NULL FOR UPDATE', [$hotelId]);
            if ($id) {
                $room = $this->row('SELECT * FROM rooms WHERE id=? AND archived_at IS NULL FOR UPDATE', [$id]);
            }
        } elseif ($id) {
            $active = $kind === 'hotels' ? ' AND archived_at IS NULL' : '';
            $this->row("SELECT id FROM $kind WHERE id=?$active FOR UPDATE", [$id]);
        }
        if ($action === 'remove') {
            if ($kind === 'amenities') {
                if ($this->run('SELECT 1 FROM hotel_amenity WHERE amenity_id=? UNION ALL SELECT 1 FROM room_amenity WHERE amenity_id=? LIMIT 1', [$id, $id])->fetch()) {
                    $this->reject('amenity_in_use', 409);
                }
                $this->run('DELETE FROM amenities WHERE id=?', [$id]);
            } else {
                $extra = $kind === 'hotels' ? ',published=0' : '';
                $this->run("UPDATE $kind SET archived_at=CURRENT_TIMESTAMP$extra WHERE id=?", [$id]);
            }
        } elseif ($action === 'publish' || $action === 'hide') {
            $this->write('hotels', $id, ['published' => (int)($action === 'publish')]);
        } else {
            $values = ['name' => $this->text($data, 'name', 120)];
            if ($kind === 'providers') {
                $values['commission_rate'] = $this->decimal($data['commission_rate'] ?? null, true);
            } elseif ($kind === 'amenities') {
                $values += [
                    'name_fr' => $this->text($data, 'name_fr', 120, false),
                    'name_ar' => $this->text($data, 'name_ar', 120, false),
                    'description' => $this->text($data, 'description', 4000, false),
                    'description_fr' => $this->text($data, 'description_fr', 4000, false),
                    'description_ar' => $this->text($data, 'description_ar', 4000, false),
                    'category' => $this->text($data, 'category', 80, false),
                    'icon' => $this->choice($data, 'icon', self::ICONS),
                    'image' => empty($data['image']) ? null : $this->image($data['image']),
                ];
            } else {
                $cover = $kind === 'hotels' && !empty($data['cover_image']) ? $this->image($data['cover_image']) : null;
                $values += [
                    'description' => $this->text($data, 'description', 4000),
                    'description_fr' => $this->text($data, 'description_fr', 4000, false),
                    'description_ar' => $this->text($data, 'description_ar', 4000, false),
                    'gallery' => $this->gallery($data, $cover !== null),
                ];
                if ($kind === 'hotels') {
                    $values += $this->hotelFields($data) + ['cover_image' => $cover];
                    // Retain the legacy column for existing installations; public prices come from rooms.
                    if (isset($data['price_per_night']) || !$id) {
                        $values['price_per_night'] = $this->decimal($data['price_per_night'] ?? '0.01');
                    }
                } else {
                    $values += [
                        'hotel_id' => $hotelId,
                        'price_per_night' => $this->decimal($data['price_per_night'] ?? null),
                        'type' => $this->text($data, 'type', 80),
                        'capacity' => $this->integer($data['capacity'] ?? null, 1, 65535),
                        'quantity' => $this->integer($data['quantity'] ?? null, 1, 65535),
                        'availability_status' => $this->choice($data, 'availability_status', ['available', 'maintenance', 'unavailable']),
                    ];
                    if ($room && ($values['quantity'] < $room['quantity'] || $values['capacity'] < $room['capacity'])) {
                        $active = $this->confirmed($id, $this->today());
                        if ($this->peak($active) > $values['quantity']
                            || max([0, ...array_column($active, 'number_of_guests')]) > $values['capacity']) {
                            $this->reject('existing_bookings', 409);
                        }
                    }
                }
            }
            $id = $this->write($kind, $id, $values);
            if ($kind === 'hotels' || $kind === 'rooms') {
                $this->attach($kind === 'hotels' ? 'hotel' : 'room', $id, $data['amenity_ids'] ?? []);
            }
        }
        $this->db->commit();
        return ['id' => $id];
    }

    private function hotelFields(array $data): array
    {
        $email = $this->text($data, 'email', 254, false);
        $lat = $this->coordinate($data, 'latitude', 90);
        $lon = $this->coordinate($data, 'longitude', 180);
        if (($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) || (($lat === null) !== ($lon === null))) {
            $this->reject();
        }
        $values = [
            'name_fr' => $this->text($data, 'name_fr', 120, false),
            'name_ar' => $this->text($data, 'name_ar', 120, false),
            'destination_id' => $this->integer($data['destination_id'] ?? null),
            'provider_id' => $this->integer($data['provider_id'] ?? null),
            'category' => $this->choice($data, 'category', self::CATEGORIES),
            'stars' => $this->integer($data['stars'] ?? 0, 0, 5),
            'address' => $this->text($data, 'address', 250),
            'phone' => $this->phone($this->text($data, 'phone', 30)),
            'whatsapp' => $this->phone($this->text($data, 'whatsapp', 30)),
            'email' => $email,
            'latitude' => $lat,
            'longitude' => $lon,
            'check_in_time' => $this->time($data, 'check_in_time'),
            'check_out_time' => $this->time($data, 'check_out_time'),
            'cancellation_policy' => $this->text($data, 'cancellation_policy', 4000),
            'cancellation_policy_fr' => $this->text($data, 'cancellation_policy_fr', 4000, false),
            'cancellation_policy_ar' => $this->text($data, 'cancellation_policy_ar', 4000, false),
            'published' => $this->integer($data['published'] ?? 0, 0, 1),
        ];
        if (isset($data['commission_rate'])) {
            $values['commission_rate'] = $this->decimal($data['commission_rate'], true);
        }
        return $values;
    }

    private function today(): string
    {
        return (new DateTimeImmutable('now', new DateTimeZone('Africa/Casablanca')))->format('Y-m-d');
    }

    private function date(mixed $value, string $error): DateTimeImmutable
    {
        if (!is_string($value) || !preg_match('/^[1-9]\d{3}-\d{2}-\d{2}$/D', $value)) {
            $this->reject($error);
        }
        $date = DateTimeImmutable::createFromFormat('!Y-m-d', $value, new DateTimeZone('UTC'));
        if (!$date || $date->format('Y-m-d') !== $value) {
            $this->reject($error);
        }
        return $date;
    }

    private function stay(array $data): array
    {
        $from = $this->date($data['check_in_date'] ?? null, 'check_in');
        $to = $this->date($data['check_out_date'] ?? null, 'check_out');
        if ($from->format('Y-m-d') < $this->today()) {
            $this->reject('check_in');
        }
        if ($to <= $from || $from->diff($to)->days > 65535) {
            $this->reject('check_out');
        }
        return [$from->format('Y-m-d'), $to->format('Y-m-d'), $from->diff($to)->days];
    }

    private function confirmed(int $room, string $from, string $to = '9999-12-31', bool $lock = true): array
    {
        return $this->run(
            "SELECT check_in_date,check_out_date,number_of_guests FROM bookings
             WHERE room_id=? AND status='confirmed' AND check_out_date>? AND check_in_date<?" . ($lock ? ' FOR UPDATE' : ''),
            [$room, $from, $to]
        )->fetchAll();
    }

    private function peak(array $stays, string $from = '1000-01-01', string $to = '9999-12-31'): int
    {
        $events = [];
        foreach ($stays as $stay) {
            $start = max($from, $stay['check_in_date']);
            $end = min($to, $stay['check_out_date']);
            $events[$start] = ($events[$start] ?? 0) + 1;
            $events[$end] = ($events[$end] ?? 0) - 1;
        }
        ksort($events);
        $used = $peak = 0;
        foreach ($events as $change) {
            $used += $change;
            $peak = max($peak, $used);
        }
        return $peak;
    }

    private function bookingHotel(int $id, bool $lock): array
    {
        return $this->row(
            'SELECT h.*,d.published AS destination_published,p.commission_rate AS provider_rate
             FROM hotels h JOIN destinations d ON d.id=h.destination_id JOIN providers p ON p.id=h.provider_id
             WHERE h.id=?' . ($lock ? ' FOR UPDATE OF h FOR SHARE OF d,p' : ''), [$id]
        );
    }

    private function bookingRoom(int $hotel, int $room, bool $lock): array
    {
        return $this->row('SELECT * FROM rooms WHERE id=? AND hotel_id=?' . ($lock ? ' FOR UPDATE' : ''), [$room, $hotel]);
    }

    private function remaining(array $hotel, array $room, string $from, string $to, bool $lock): int
    {
        if ($hotel['archived_at'] || $room['archived_at'] || $room['availability_status'] !== 'available') {
            return 0;
        }
        return $room['quantity'] - $this->peak($this->confirmed($room['id'], $from, $to, $lock), $from, $to);
    }

    public function availability(array $data): array
    {
        [$from, $to] = $this->stay($data);
        $hotel = $this->bookingHotel($this->integer($data['hotel_id'] ?? null), false);
        if (!$hotel['published'] || !$hotel['destination_published'] || $hotel['archived_at']) {
            $this->reject('not_found', 404);
        }
        $room = $this->bookingRoom($hotel['id'], $this->integer($data['room_id'] ?? null), false);
        if ($room['archived_at']) {
            $this->reject('not_found', 404);
        }
        return ['remaining' => $this->remaining($hotel, $room, $from, $to, false)];
    }

    public function book(array $data): array
    {
        [$from, $to, $nights] = $this->stay($data);
        $guests = $this->integer($data['number_of_guests'] ?? null, 1, 65535, 'guests');
        $name = $this->text($data, 'customer_name', 120);
        $phone = $this->phone($this->text($data, 'customer_phone', 35));
        $email = $this->text($data, 'customer_email', 254, false);
        if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->reject('email');
        }
        $requests = $this->text($data, 'special_requests', 2000, false);
        $this->db->beginTransaction();
        $hotel = $this->bookingHotel($this->integer($data['hotel_id'] ?? null), true);
        if (!$hotel['published'] || !$hotel['destination_published'] || $hotel['archived_at']) {
            $this->reject('not_found', 404);
        }
        $room = $this->bookingRoom($hotel['id'], $this->integer($data['room_id'] ?? null), true);
        if ($guests > $room['capacity']) {
            $this->reject('capacity');
        }
        if ($this->remaining($hotel, $room, $from, $to, true) < 1) {
            $this->reject('unavailable', 409);
        }
        $price = $room['price_per_night'];
        $total = $this->row('SELECT CAST(? AS DECIMAL(9,2)) * CAST(? AS UNSIGNED) AS total', [$price, $nights])['total'];
        $reference = 'SUS-' . substr($this->today(), 0, 4) . '-' . strtoupper(bin2hex(random_bytes(10)));
        $booking = [
            'booking_reference' => $reference, 'hotel_id' => $hotel['id'], 'room_id' => $room['id'],
            'provider_id' => $hotel['provider_id'], 'destination_id' => $hotel['destination_id'],
            'hotel_name' => $hotel['name'], 'room_name' => $room['name'],
            'check_in_date' => $from, 'check_out_date' => $to, 'number_of_guests' => $guests,
            'customer_name' => $name, 'customer_phone' => $phone, 'customer_email' => $email, 'special_requests' => $requests,
            'number_of_nights' => $nights, 'price_per_night' => $price, 'total_price' => $total, 'status' => 'pending',
            'commission_rate' => $hotel['commission_rate'] ?? $hotel['provider_rate'],
        ];
        $this->write('bookings', 0, $booking);
        $this->db->commit();
        $arrival = implode('/', array_reverse(explode('-', $from)));
        $departure = implode('/', array_reverse(explode('-', $to)));
        $message = match ($data['language'] ?? 'fr') {
            'en' => "Hello, I would like to confirm my booking request.\n\n"
                . "Hotel: {$hotel['name']}\nReference: $reference\nName: $name\nRoom: {$room['name']}\n"
                . "Arrival: $arrival\nDeparture: $departure\nGuests: $guests\nNights: $nights\nTotal: $total MAD",
            'ar' => "السلام عليكم، أود تأكيد طلب الحجز.\n\n"
                . "الفندق: " . ($hotel['name_ar'] ?: $hotel['name']) . "\nالمرجع: $reference\nالاسم: $name\nالغرفة: {$room['name']}\n"
                . "الوصول: $arrival\nالمغادرة: $departure\nالأشخاص: $guests\nالليالي: $nights\nالمجموع: $total درهم",
            default => "Bonjour, je souhaite confirmer ma demande de réservation.\n\n"
                . "Hôtel : " . ($hotel['name_fr'] ?: $hotel['name']) . "\nRéférence : $reference\nNom : $name\nChambre : {$room['name']}\n"
                . "Arrivée : $arrival\nDépart : $departure\nPersonnes : $guests\nNuits : $nights\nTotal : $total DH",
        };
        return [
            'booking_reference' => $reference, 'number_of_nights' => $nights, 'price_per_night' => $price,
            'total_price' => $total, 'status' => 'pending',
            'whatsapp_url' => 'https://wa.me/' . substr($hotel['whatsapp'], 1) . '?text=' . rawurlencode($message),
        ];
    }

    public function bookings(array $query): array
    {
        $where = [];
        $args = [];
        if (($query['reference'] ?? '') !== '') {
            $where[] = 'LOCATE(?,booking_reference)>0';
            $args[] = $this->text($query, 'reference', 40);
        }
        if (($query['customer_name'] ?? '') !== '') {
            $where[] = 'LOCATE(?,b.customer_name)>0';
            $args[] = $this->text($query, 'customer_name', 120);
        }
        foreach (['hotel_id', 'destination_id'] as $field) {
            if (($query[$field] ?? '') !== '') {
                $where[] = "b.$field=?";
                $args[] = $this->integer($query[$field]);
            }
        }
        foreach (['check_in_date', 'check_out_date'] as $field) {
            if (($query[$field] ?? '') !== '') {
                $where[] = "b.$field=?";
                $args[] = $this->date($query[$field], $field)->format('Y-m-d');
            }
        }
        if (($query['status'] ?? '') !== '') {
            $where[] = 'b.status=?';
            $args[] = $this->choice($query, 'status', ['pending', 'confirmed', 'cancelled', 'completed']);
        }
        $filter = $where ? ' WHERE ' . implode(' AND ', $where) : '';
        $page = $this->integer($query['page'] ?? 1, 1, 1000000);
        $offset = ($page - 1) * 25;
        return [
            'bookings' => $this->run(
                "SELECT b.*,d.name AS destination_name FROM bookings b JOIN destinations d ON d.id=b.destination_id
                 $filter ORDER BY b.id DESC LIMIT 25 OFFSET $offset", $args
            )->fetchAll(),
            'total' => $this->run("SELECT COUNT(*) FROM bookings b$filter", $args)->fetchColumn(),
            'stats' => $this->statistics()['bookings'],
            'hotels' => $this->run('SELECT id,name FROM hotels ORDER BY name,id')->fetchAll(),
        ];
    }

    public function statistics(): array
    {
        $stats = array_fill_keys(['pending', 'confirmed', 'cancelled', 'completed'], 0);
        foreach ($this->run('SELECT status,COUNT(*) AS total FROM bookings GROUP BY status') as $group) {
            $stats[$group['status']] = (int)$group['total'];
        }
        return [
            'bookings' => ['total' => array_sum($stats), ...$stats],
            'hotels' => $this->row(
                'SELECT COUNT(*) AS total,COALESCE(SUM(h.published=1 AND d.published=1),0) AS published
                 FROM hotels h JOIN destinations d ON d.id=h.destination_id WHERE h.archived_at IS NULL', []
            ),
        ];
    }

    public function transition(array $data): array
    {
        $id = $this->integer($data['id'] ?? null);
        $next = $this->choice($data, 'status', ['confirmed', 'cancelled', 'completed']);
        $keys = $this->row('SELECT hotel_id,room_id FROM bookings WHERE id=?', [$id]);
        // Hotel, room, booking: all inventory writes acquire the same locks in this order.
        $this->db->beginTransaction();
        $hotel = $this->bookingHotel($keys['hotel_id'], true);
        $room = $this->bookingRoom($keys['hotel_id'], $keys['room_id'], true);
        $booking = $this->row('SELECT * FROM bookings WHERE id=? FOR UPDATE', [$id]);
        $current = $booking['status'];
        if ($current !== $next) {
            $allowed = ['pending' => ['confirmed', 'cancelled'], 'confirmed' => ['completed', 'cancelled']];
            if (!in_array($next, $allowed[$current] ?? [], true)) {
                $this->reject('invalid_transition', 409);
            }
            if ($next === 'confirmed') {
                if ($booking['check_out_date'] <= $this->today()
                    || $booking['number_of_guests'] > $room['capacity']
                    || $this->remaining($hotel, $room, $booking['check_in_date'], $booking['check_out_date'], true) < 1) {
                    $this->reject('unavailable', 409);
                }
            } elseif ($next === 'completed') {
                $now = new DateTimeImmutable('now', new DateTimeZone('Africa/Casablanca'));
                if ($booking['check_out_date'] . ' ' . $hotel['check_out_time'] > $now->format('Y-m-d H:i:s')) {
                    $this->reject('stay_not_finished', 409);
                }
                $this->run(
                    'INSERT INTO commissions (booking_id,provider_id,booking_amount,commission_rate,commission_amount,provider_amount)
                     SELECT b.id,b.provider_id,b.total_price,b.commission_rate,
                            ROUND(b.total_price*b.commission_rate/100,2),
                            b.total_price-ROUND(b.total_price*b.commission_rate/100,2)
                     FROM bookings b WHERE b.id=?', [$id]
                );
            }
            $this->write('bookings', $id, ['status' => $next]);
        }
        $this->db->commit();
        return ['id' => $id, 'status' => $next];
    }

    public function commissions(array $query): array
    {
        $where = [];
        $args = [];
        if (($query['provider_id'] ?? '') !== '') {
            $where[] = 'c.provider_id=?';
            $args[] = $this->integer($query['provider_id']);
        }
        if (($query['status'] ?? '') !== '') {
            $where[] = 'c.payment_status=?';
            $args[] = $this->choice($query, 'status', ['unpaid', 'paid']);
        }
        if (($query['month'] ?? '') !== '') {
            $month = $this->text($query, 'month', 7);
            if (!preg_match('/^[1-9]\d{3}-(?:0[1-9]|1[0-2])$/D', $month)) {
                $this->reject();
            }
            $where[] = "DATE_FORMAT(COALESCE(c.paid_at,c.created_at),'%Y-%m')=?";
            $args[] = $month;
        }
        $filter = $where ? ' WHERE ' . implode(' AND ', $where) : '';
        $page = $this->integer($query['page'] ?? 1, 1, 1000000);
        $offset = ($page - 1) * 25;
        $today = $this->today();
        $stats = $this->row(
            "SELECT COALESCE(SUM(commission_amount),0) AS total,
                    COALESCE(SUM(IF(payment_status='paid',commission_amount,0)),0) AS paid,
                    COALESCE(SUM(IF(payment_status='unpaid',commission_amount,0)),0) AS unpaid,
                    COALESCE(SUM(IF(payment_status='paid' AND DATE_FORMAT(paid_at,'%Y-%m')=?,commission_amount,0)),0) AS month,
                    COALESCE(SUM(IF(payment_status='paid' AND YEAR(paid_at)=?,commission_amount,0)),0) AS year
             FROM commissions", [substr($today, 0, 7), substr($today, 0, 4)]
        );
        $stats['booking_value'] = $this->run("SELECT COALESCE(SUM(total_price),0) FROM bookings WHERE status='completed'")->fetchColumn();
        return [
            'commissions' => $this->run(
                "SELECT c.*,b.booking_reference,b.hotel_name,p.name AS provider_name
                 FROM commissions c JOIN bookings b ON b.id=c.booking_id JOIN providers p ON p.id=c.provider_id
                 $filter ORDER BY c.id DESC LIMIT 25 OFFSET $offset", $args
            )->fetchAll(),
            'total' => $this->run("SELECT COUNT(*) FROM commissions c$filter", $args)->fetchColumn(),
            'stats' => $stats,
            'monthly' => $this->run(
                "SELECT DATE_FORMAT(paid_at,'%Y-%m') AS month,SUM(commission_amount) AS amount
                 FROM commissions WHERE payment_status='paid' GROUP BY month ORDER BY month", []
            )->fetchAll(),
        ];
    }

    public function pay(array $data): array
    {
        $id = $this->integer($data['id'] ?? null);
        $now = new DateTimeImmutable('now', new DateTimeZone('Africa/Casablanca'));
        $this->run("UPDATE commissions SET payment_status='paid',paid_at=? WHERE id=? AND payment_status='unpaid'",
            [$now->format('Y-m-d H:i:s'), $id]);
        return $this->row('SELECT id,payment_status,paid_at FROM commissions WHERE id=?', [$id]);
    }
}
