users
- id
- full_name
- email
- phone
- role

rooms
- id
- number
- floor
- type
- price_per_night

bookings
- id
- guest_id → users.id
- room_id → rooms.id
- check_in
- check_out
- guests_count
- total_price
- status

payments
- id
- booking_id → bookings.id
- amount_in_cent
- status
- paid_at