import "reflect-metadata";
import { Author } from "../authors/author.entity";
import { Book } from "../books/book.entity";
import { AppDataSource } from "../data-source";

type SeedAuthor = { name: string; bio: string; books: [title: string, publishedYear: number][] };

const authors: SeedAuthor[] = [
  { name: "Frank Herbert", bio: "American science fiction author.", books: [["Dune", 1965], ["Dune Messiah", 1969], ["Children of Dune", 1976]] },
  { name: "Ursula K. Le Guin", bio: "American author of speculative fiction.", books: [["A Wizard of Earthsea", 1968], ["The Left Hand of Darkness", 1969], ["The Dispossessed", 1974]] },
  { name: "Isaac Asimov", bio: "American writer and professor of biochemistry.", books: [["Foundation", 1951], ["I, Robot", 1950], ["The Gods Themselves", 1972]] },
  { name: "Jane Austen", bio: "English novelist of the Regency era.", books: [["Pride and Prejudice", 1813], ["Sense and Sensibility", 1811], ["Emma", 1815]] },
  { name: "George Orwell", bio: "English novelist and essayist.", books: [["Nineteen Eighty-Four", 1949], ["Animal Farm", 1945], ["Homage to Catalonia", 1938]] },
  { name: "Toni Morrison", bio: "American novelist, Nobel laureate.", books: [["Beloved", 1987], ["Song of Solomon", 1977], ["The Bluest Eye", 1970]] },
  { name: "Gabriel García Márquez", bio: "Colombian novelist, Nobel laureate.", books: [["One Hundred Years of Solitude", 1967], ["Love in the Time of Cholera", 1985], ["Chronicle of a Death Foretold", 1981]] },
  { name: "Haruki Murakami", bio: "Japanese novelist.", books: [["Norwegian Wood", 1987], ["Kafka on the Shore", 2002], ["The Wind-Up Bird Chronicle", 1994]] },
  { name: "Terry Pratchett", bio: "English humorist and fantasy author.", books: [["The Colour of Magic", 1983], ["Guards! Guards!", 1989], ["Small Gods", 1992]] },
  { name: "Octavia E. Butler", bio: "American science fiction author.", books: [["Kindred", 1979], ["Parable of the Sower", 1993], ["Dawn", 1987]] },
];

async function seed() {
  await AppDataSource.initialize();
  await AppDataSource.runMigrations();

  await AppDataSource.transaction(async (em) => {
    // Start from a clean slate so the script can be re-run safely.
    await em.createQueryBuilder().delete().from(Book).execute();
    await em.createQueryBuilder().delete().from(Author).execute();

    for (const { books, ...authorData } of authors) {
      const author = await em.getRepository(Author).save(em.getRepository(Author).create(authorData));
      await em.getRepository(Book).save(
        books.map(([title, publishedYear]) => em.getRepository(Book).create({ title, publishedYear, authorId: author.id })),
      );
    }
  });

  const [authorCount, bookCount] = await Promise.all([
    AppDataSource.getRepository(Author).count(),
    AppDataSource.getRepository(Book).count(),
  ]);
  console.log(`Seeded ${authorCount} authors and ${bookCount} books.`);
}

seed()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => AppDataSource.destroy());
