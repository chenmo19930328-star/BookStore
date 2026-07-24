package com.example.bookstorebackend.entity

import com.fasterxml.jackson.annotation.JsonBackReference
import jakarta.persistence.*
import java.math.BigDecimal

@Entity
@Table(name = "order_item")
class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Int? = null

    @JsonBackReference("order-item")
    @ManyToOne
    @JoinColumn(name = "order_id")
    lateinit var order: Order

    @ManyToOne
    @JoinColumn(name = "book_id")
    lateinit var book: Book

    var quantity = 1

    var price: BigDecimal = BigDecimal.ZERO

    var subtotal: BigDecimal = BigDecimal.ZERO
}