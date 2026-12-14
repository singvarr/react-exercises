import { AppDataSource } from "../data-source";
import { ConflictError, NotFoundError } from "../common/errors";
import { Book } from "../books/book.entity";
import { Author } from "./author.entity";
import type { CreateAuthorInput, UpdateAuthorInput } from "./author.schemas";

class AuthorService {
  private get repo() {
    return AppDataSource.getRepository(Author);
  }

  findAll() {
    return this.repo.find({ order: { id: "ASC" } });
  }

  async findById(id: number) {
    const author = await this.repo.findOneBy({ id });
    if (!author) throw new NotFoundError(`Author ${id} not found`);
    return author;
  }

  async exists(id: number) {
    return this.repo.existsBy({ id });
  }

  create(input: CreateAuthorInput) {
    return this.repo.save(this.repo.create(input));
  }

  async update(id: number, input: UpdateAuthorInput) {
    const author = await this.findById(id);
    this.repo.merge(author, input);
    return this.repo.save(author);
  }

  async remove(id: number) {
    const author = await this.findById(id);
    const booksCount = await AppDataSource.getRepository(Book).countBy({ authorId: id });
    if (booksCount > 0) {
      throw new ConflictError(`Author ${id} has ${booksCount} book(s); delete them first`);
    }
    await this.repo.remove(author);
  }
}

export const authorService = new AuthorService();
