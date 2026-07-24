package com.example.bookstorebackend.entity

import com.fasterxml.jackson.annotation.JsonBackReference
import com.fasterxml.jackson.annotation.JsonManagedReference
import jakarta.persistence.*
import java.math.BigDecimal
import java.time.LocalDateTime

@Entity
@Table(name = "orders")
class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Int? = null

    @JsonBackReference("user-order")
    @ManyToOne
    @JoinColumn(name = "user_id")
    lateinit var user: User

    var total: BigDecimal = BigDecimal.ZERO

    var orderDate: LocalDateTime = LocalDateTime.now()

    @JsonManagedReference("order-item")
    @OneToMany(
        mappedBy = "order",
        cascade = [CascadeType.ALL],
        fetch = FetchType.EAGER
    )
    var items = mutableListOf<OrderItem>()
}