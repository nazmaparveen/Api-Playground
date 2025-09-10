import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProjectDto) {
  const profile = await this.prisma.profile.findUnique({
    where: { id: data.profileId },
  });

  if (!profile) {
    throw new NotFoundException(`Profile #${data.profileId} not found`);
  }

  return this.prisma.project.create({ data });
}


  findAll() {
    return this.prisma.project.findMany({
      include: { profile: true },
    });
  }

  async findOne(id: number) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: { profile: true },
    });
    if (!project) throw new NotFoundException(`Project #${id} not found`);
    return project;
  }

  async update(id: number, data: UpdateProjectDto) {
    await this.findOne(id); // ensures it exists
    return this.prisma.project.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.project.delete({ where: { id } });
  }
}
