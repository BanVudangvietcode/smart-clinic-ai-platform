INSERT INTO users (full_name, email, phone, password_hash, status, created_at, updated_at)
VALUES
('Nguyen Van An', 'an.nguyen@smartclinic.local', '0901000001', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Tran Thi Bich', 'bich.tran@smartclinic.local', '0901000002', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Le Hoang Nam', 'nam.le@smartclinic.local', '0901000003', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Pham Thu Ha', 'ha.pham@smartclinic.local', '0901000004', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Do Quang Huy', 'huy.do@smartclinic.local', '0901000005', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Vu Mai Linh', 'linh.vu@smartclinic.local', '0901000006', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Bui Tuan Kiet', 'kiet.bui@smartclinic.local', '0901000007', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Dang Ngoc Anh', 'anh.dang@smartclinic.local', '0901000008', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Hoang Duc Minh', 'minh.hoang@smartclinic.local', '0901000009', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Nguyen Phuong Thao', 'thao.nguyen@smartclinic.local', '0901000010', '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK', 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u
JOIN roles r ON (
  (u.email IN ('an.nguyen@smartclinic.local', 'bich.tran@smartclinic.local') AND r.name = 'ROLE_ADMIN') OR
  (u.email IN ('nam.le@smartclinic.local', 'ha.pham@smartclinic.local', 'huy.do@smartclinic.local') AND r.name = 'ROLE_DOCTOR') OR
  (u.email IN ('linh.vu@smartclinic.local', 'kiet.bui@smartclinic.local') AND r.name = 'ROLE_RECEPTIONIST') OR
  (u.email IN ('anh.dang@smartclinic.local', 'minh.hoang@smartclinic.local', 'thao.nguyen@smartclinic.local') AND r.name = 'ROLE_PATIENT')
)
WHERE u.email IN (
  'an.nguyen@smartclinic.local',
  'bich.tran@smartclinic.local',
  'nam.le@smartclinic.local',
  'ha.pham@smartclinic.local',
  'huy.do@smartclinic.local',
  'linh.vu@smartclinic.local',
  'kiet.bui@smartclinic.local',
  'anh.dang@smartclinic.local',
  'minh.hoang@smartclinic.local',
  'thao.nguyen@smartclinic.local'
);