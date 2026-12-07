// ==============================================================
// Community Library API - starter data
// CSE 230 Lesson 7 - handed out in Session 1
//
// data/books.js - five books, kept in memory while the server runs.
// Sessions 1-3 read and change this array. Session 4 moves the books
// into MongoDB, and this file becomes the seed data.
// ==============================================================

export const books = [
  {
    id: '1',
    title: 'Things Fall Apart',
    author: 'Chinua Achebe',
    year: 1958,
    genre: 'fiction',
    onLoan: false,
  },
  {
    id: '2',
    title: 'The Snow Leopard',
    author: 'Peter Matthiessen',
    year: 1978,
    genre: 'non-fiction',
    onLoan: true,
  },
  {
    id: '3',
    title: 'Palpasa Cafe',
    author: 'Narayan Wagle',
    year: 2005,
    genre: 'fiction',
    onLoan: false,
  },
  {
    id: '4',
    title: 'Ariel',
    author: 'Sylvia Plath',
    year: 1965,
    genre: 'poetry',
    onLoan: false,
  },
  {
    id: '5',
    title: 'Matilda',
    author: 'Roald Dahl',
    year: 1988,
    genre: 'children',
    onLoan: true,
  },
];