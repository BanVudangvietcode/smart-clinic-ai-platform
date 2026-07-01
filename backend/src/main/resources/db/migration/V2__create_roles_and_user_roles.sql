CREATE TABLE roles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255)
);

CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    CONSTRAINT fk_user_roles_user
        FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT fk_user_roles_role
        FOREIGN KEY (role_id) REFERENCES roles(id)
);

INSERT INTO roles (name, description)
VALUES
('ROLE_ADMIN', 'Quản trị viên hệ thống'),
('ROLE_DOCTOR', 'Bác sĩ'),
('ROLE_RECEPTIONIST', 'Lễ tân'),
('ROLE_PATIENT', 'Bệnh nhân');