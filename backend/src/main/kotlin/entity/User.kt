package com.example.bookstorebackend.entity

import jakarta.persistence.*
import com.fasterxml.jackson.annotation.JsonBackReference
import com.fasterxml.jackson.annotation.JsonManagedReference

@Entity
@Table(name = "user")
class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Int? = null

    var username: String = ""

    var password: String = ""

    var email: String = ""
    var role: String = "USER"

    @JsonManagedReference("user-cart")
    @OneToMany(mappedBy = "user", cascade = [CascadeType.ALL])
    var carts = mutableListOf<Cart>()

    @JsonManagedReference("user-order")
    @OneToMany(mappedBy = "user", cascade = [CascadeType.ALL])
    var orders = mutableListOf<Order>()

    @JsonManagedReference("user-profile")
    @OneToOne(mappedBy = "user", cascade = [CascadeType.ALL])
    var profile: Profile? = null
}