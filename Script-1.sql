
USE bd_practica;

CREATE TABLE empleados (
    codigo INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    edad INT,
    CIUDAD VARCHAR(100),
    TELEFONO VARCHAR(20),
    SEXO VARCHAR(20),
    EMAIL VARCHAR(120),
    FECHANAC DATE,
    SALARIO DECIMAL(10,2),
    PROFESION VARCHAR(100)
);

INSERT INTO empleados
(nombre, edad, CIUDAD, TELEFONO, SEXO, EMAIL, FECHANAC, SALARIO, PROFESION)
VALUES
('Daniela Castro', 28, 'Quevedo', '0991234567', 'Femenino',
'daniela.castro@gmail.com', '1998-04-12', 750.00, 'Contadora');

INSERT INTO empleados
(nombre, edad, CIUDAD, TELEFONO, SEXO, EMAIL, FECHANAC, SALARIO, PROFESION)
VALUES
('Luis Fernando Torres', 32, 'Babahoyo', '0987654321', 'Masculino',
'luis.torres@gmail.com', '1994-06-18', 900.00, 'Ingeniero');

select* from empleados;
