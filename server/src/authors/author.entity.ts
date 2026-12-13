import {
  Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn, type Relation,
} from "typeorm";
import { Book } from "../books/book.entity";

// Column types are explicit: tsx (dev runner) doesn't emit decorator metadata.
@Entity("authors")
export class Author {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 100 })
  name: string;

  @Column({ type: "text", nullable: true })
  bio: string | null;

  @OneToMany(() => Book, (book) => book.author)
  books: Relation<Book[]>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
