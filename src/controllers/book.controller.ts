import { Request, Response, NextFunction } from 'express';

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
}

let books: Book[] = [];
let nextId = 1;

export const getAllBooks = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).json({ data: books });
  } catch (error) {
    next(error);
  }
};

export const getBookById = (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookId = parseInt(req.params.id as string);
    const book = books.find(b => b.id === bookId);

    if (!book) {
      const error = new Error('Buku tidak ditemukan');
      (error as any).status = 404; 
      throw error;
    }

    res.status(200).json({ data: book });
  } catch (error) {
    next(error);
  }
};

export const createBook = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, author, year } = req.body;

    if (!title || !author || !year) {
      const error = new Error('Title, author, dan year wajib diisi');
      (error as any).status = 400; 
      throw error;
    }

    const newBook: Book = {
      id: nextId++,
      title,
      author,
      year,
    };

    books.push(newBook);
    res.status(201).json({ message: 'Buku berhasil ditambahkan', data: newBook });
  } catch (error) {
    next(error);
  }
};

export const updateBook = (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookId = parseInt(req.params.id as string);
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
      const error = new Error('Buku tidak ditemukan untuk diupdate');
      (error as any).status = 404;
      throw error;
    }

    const { title, author, year } = req.body;
    books[bookIndex] = {
      ...books[bookIndex],
      title: title ?? books[bookIndex].title,
      author: author ?? books[bookIndex].author,
      year: year ?? books[bookIndex].year,
    };

    res.status(200).json({ message: 'Buku sudah berhasil di update', data: books[bookIndex] });
  } catch (error) {
    next(error);
  }
};

export const deleteBook = (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookId = parseInt(req.params.id as string);
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
      const error = new Error('Buku tidak ditemukan untuk dihapus');
      (error as any).status = 404;
      throw error;
    }

    books.splice(bookIndex, 1);
    res.status(200).json({ message: 'Buku Berhasil Dihapus, Bye - Bye' });
  } catch (error) {
    next(error);
  }
};
