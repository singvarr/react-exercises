import { AppDataSource } from "../data-source";
import { BadRequestError, ConflictError, NotFoundError } from "../common/errors";
import { authorService } from "../authors/author.service";
import { Book } from "./book.entity";
import type { CreateBookInput, ListBooksQuery, UpdateBookInput } from "./book.schemas";

const withAuthor = { author: { id: true, name: true } } as const;

class BookService {
  private get repo() {
    return AppDataSource.getRepository(Book);
  }

  findAll(query: ListBooksQuery) {
    return this.repo.find({
      where: { authorId: query.authorId },
      relations: { author: true },
      select: { ...this.allColumns(), ...withAuthor },
      order: { id: "ASC" },
    });
  }

  /** Books of one author; 404 if the author doesn't exist (unlike the list filter). */
  async findByAuthor(authorId: number) {
    await authorService.findById(authorId);
    return this.findAll({ authorId });
  }

  async findById(id: number) {
    const book = await this.repo.findOne({
      where: { id },
      relations: { author: true },
      select: { ...this.allColumns(), ...withAuthor },
    });
    if (!book) throw new NotFoundError(`Book ${id} not found`);
    return book;
  }

  async create(input: CreateBookInput) {
    await this.assertAuthorExists(input.authorId);
    await this.assertIsbnFree(input.isbn);
    const book = await this.repo.save(this.repo.create(input));
    return this.findById(book.id);
  }

  async update(id: number, input: UpdateBookInput) {
    const book = await this.findById(id);
    if (input.authorId !== undefined && input.authorId !== book.authorId) {
      await this.assertAuthorExists(input.authorId);
    }
    if (input.isbn && input.isbn !== book.isbn) await this.assertIsbnFree(input.isbn);

    const { author: _author, ...columns } = book;
    await this.repo.save(this.repo.merge(this.repo.create(columns), input));
    return this.findById(id);
  }

  async remove(id: number) {
    const book = await this.findById(id);
    await this.repo.remove(book);
  }

  private allColumns() {
    return Object.fromEntries(this.repo.metadata.columns.map((c) => [c.propertyName, true]));
  }

  private async assertAuthorExists(authorId: number) {
    if (!(await authorService.exists(authorId))) {
      throw new BadRequestError(`Author ${authorId} does not exist`);
    }
  }

  private async assertIsbnFree(isbn: string | null | undefined) {
    if (isbn && (await this.repo.existsBy({ isbn }))) {
      throw new ConflictError(`Book with ISBN ${isbn} already exists`);
    }
  }
}

export const bookService = new BookService();
