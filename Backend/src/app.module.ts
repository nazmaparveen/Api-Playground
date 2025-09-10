import { Module } from '@nestjs/common';
import { ProfileModule } from './modules/profile/profile.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectModule } from './modules/project/project.module';
// import { ProjectModule } from './modules/project/project.module';


@Module({
  imports: [PrismaModule, ProfileModule, ProjectModule],
})
export class AppModule {}
