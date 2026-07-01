UPDATE users
SET password_hash = '$2a$10$KmtMfCdephLNZ7Wxmw6u..4SeqF23wZgjiGMz8SojpouiQWyYvNvK'
WHERE email IN (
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