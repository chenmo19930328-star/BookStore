package com.example.bookstorebackend.entity

import com.fasterxml.jackson.annotation.JsonIgnore
import jakarta.persistence.*
import java.math.BigDecimal

@Entity
@Table(name = "book")
class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Int? = null

    var title: String = ""

    var author: String = ""

    var publisher: String = ""

    var price: BigDecimal = BigDecimal.ZERO

    var stock: Int = 0

    var image: String = ""

    @JsonIgnore
    @OneToMany(mappedBy = "book", cascade = [CascadeType.ALL])
    var carts = mutableListOf<Cart>()

    @JsonIgnore
    @OneToMany(mappedBy = "book", cascade = [CascadeType.ALL])
    var orderItems = mutableListOf<OrderItem>()
}