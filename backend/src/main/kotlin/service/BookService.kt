package com.example.bookstorebackend.service

import com.example.bookstorebackend.entity.Book
import com.example.bookstorebackend.entity.Cart
import com.example.bookstorebackend.repository.BookRepository
import com.example.bookstorebackend.repository.CartRepository
import com.example.bookstorebackend.repository.UserRepository
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.stereotype.Service
import java.math.BigDecimal

// CHENLULU Student ID:m25w0326/
// Implements the business logic of the bookstore

@Service
class BookService {

    @Autowired
    lateinit var bookRepository: BookRepository

    @Autowired
    lateinit var cartRepository: CartRepository

    @Autowired
    lateinit var userRepository: UserRepository

    // Return all books
    fun getAllBooks(): List<Book> {

        return bookRepository.findAll()

    }

    // Return one book
    fun getBook(id: Int): Book {

        return bookRepository.findById(id)
            .orElseThrow {

                RuntimeException("Book not found")

            }

    }

    // Add a book into the shopping cart
    fun addCart(userId: Int, bookId: Int) {

        val user = userRepository.findById(userId).get()

        val book = bookRepository.findById(bookId).get()

        val cart = cartRepository.findByUserAndBook(user, book)

        if (cart.isPresent) {

            val c = cart.get()

            c.quantity++

            c.subtotal = book.price.multiply(BigDecimal(c.quantity))

            cartRepository.save(c)

        } else {

            val c = Cart()

            c.user = user

            c.book = book

            c.quantity = 1

            c.subtotal = book.price

            cartRepository.save(c)

        }

    }

    // Return shopping cart of one user
    fun getCart(userId: Int): List<Cart> {

        val user = userRepository.findById(userId).get()

        return cartRepository.findByUser(user)

    }

    // Reduce quantity or delete
    fun deleteCart(cartId: Int) {

        val cart = cartRepository.findById(cartId)

        if (cart.isPresent) {

            val c = cart.get()

            if (c.quantity > 1) {

                c.quantity--

                c.subtotal =
                    c.book.price.multiply(BigDecimal(c.quantity))

                cartRepository.save(c)

            } else {

                cartRepository.deleteById(cartId)

            }

        }

    }

}