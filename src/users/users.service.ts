// src/users/users.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'; // Importa tu PrismaService
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {} // Inyecta el PrismaService

  // Create -> Crear usuario
  async create(createUserDto: CreateUserDto) {
    return this.prisma.user.create({
      data: createUserDto,
    });
  }

  // Read -> Listar usuarios
  async findAll() {
    return this.prisma.user.findMany();
  }

  // Read -> Obtener un usuario por ID
  async findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // Update -> Actualizar usuario
  async update(id: number, updateUserDto: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  // Delete -> Eliminar usuario
  async remove(id: number) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}