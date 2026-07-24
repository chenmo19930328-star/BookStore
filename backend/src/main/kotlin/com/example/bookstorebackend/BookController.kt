package com.example.bookstorebackend

import com.example.bookstorebackend.entity.Book
import com.example.bookstorebackend.entity.Cart
import org.springframework.beans.factory.annotation.Autowired
import com.example.bookstorebackend.service.BookService
import org.springframework.web.bind.annotation.*

// CHENLULU Student ID:m25w0326/
// Provides REST APIs for Book and Cart.

@RestController
@CrossOrigin(
    origins = ["http://localhost:3000"],
    allowCredentials = "true"
)
class BookController {

    @Autowired
    lateinit var service: BookService

    // Return all books
    @GetMapping("/books")
    fun getAllBooks(): List<Book> {

        return service.getAllBooks()

    }

    // Return one book
    @GetMapping("/books/{id}")
    fun getBook(
        @PathVariable id: Int
    ): Book {

        return service.getBook(id)

    }

    // Add one book into user's shopping cart
    @PostMapping("/cart/{userId}/{bookId}")
    fun addCart(
        @PathVariable userId: Int,
        @PathVariable bookId: Int
    ) {

        service.addCart(userId, bookId)

    }

    // Return one user's shopping cart
    @GetMapping("/cart/{userId}")
    fun getCart(
        @PathVariable userId: Int
    ): List<Cart> {

        return service.getCart(userId)

    }

    // Reduce quantity or delete
    @DeleteMapping("/cart/{cartId}")
    fun deleteCart(
        @PathVariable cartId: Int
    ) {

        service.deleteCart(cartId)

    }

}