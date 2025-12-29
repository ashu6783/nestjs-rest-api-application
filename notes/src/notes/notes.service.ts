import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Note } from './entities/note.entity';
import { Repository } from 'typeorm';
import { Logger } from '@nestjs/common';

@Injectable()
export class NotesService {
  private logger = new Logger(NotesService.name);
  constructor(
    @InjectRepository(Note)
    private noteRepository: Repository<Note>,
  ) {}

  async create(createNoteDto: CreateNoteDto, userId: number) {
    const note = await this.noteRepository.save({
      title: createNoteDto.title,
      body: createNoteDto.body,
      userId,
    });
    this.logger.log(`new note has been created for user ${userId}`);
    return note;
  }

  async findAll(userId: number) {
    const notes = await this.noteRepository.find({
      where: {
        userId,
      },
    });
    return notes;
  }

  async findOne(id: number, userId: number) {
    const note = await this.noteRepository.findOne({ where: { id } });
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    if (note.userId !== userId) {
      throw new ForbiddenException('You do not have access to this note');
    }
    return note;
  }

  async update(id: number, updateNoteDto: UpdateNoteDto, userId: number) {
    const note = await this.noteRepository.findOne({ where: { id } });
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    if (note.userId !== userId) {
      throw new ForbiddenException('You do not have access to this note');
    }
    Object.assign(note, updateNoteDto);
    const updatedNote = await this.noteRepository.save(note);
    this.logger.log(`note ${id} has been updated by user ${userId}`);
    return updatedNote;
  }

  async remove(id: number, userId: number) {
    const note = await this.noteRepository.findOne({ where: { id } });
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    if (note.userId !== userId) {
      throw new ForbiddenException('You do not have access to this note');
    }
    await this.noteRepository.remove(note);
    this.logger.log(`note ${id} has been deleted by user ${userId}`);
    return { message: 'Note deleted successfully' };
  }
}
