import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotesService } from './notes.service';
import { NotesController } from './notes.controller';
import { AuthModule } from 'src/auth/auth.module';
import { UserModule } from 'src/user/user.module';
import { Note } from './entities/note.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Note]),
    AuthModule,
    UserModule,
  ],
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}
