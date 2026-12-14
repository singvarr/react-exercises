import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, type Relation,
} from "typeorm";
import { Author } from "../authors/author.entity";

@Entity("books")
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 200 })
  title: string;

  @Column({ type: "integer", nullable: true })
  publishedYear: number | null;

  @Column({ type: "varchar", length: 20, nullable: true, unique: true })
  isbn: string | null;

  @Column({ type: "integer" })
  authorId: number;

  @ManyToOne(() => Author, (author) => author.books, { nullable: false, onDelete: "RESTRICT" })
  @JoinColumn({ name: "authorId" })
  author: Relation<Author>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
