package com.example.bookstorebackend.repository

import com.example.bookstorebackend.entity.Book
import org.springframework.data.jpa.repository.JpaRepository

// CHENLULU Student ID:m25w0326/
// Repository for Book table.

interface BookRepository :
    JpaRepository<Book, Int>