package com.example.bookstorebackend.config

import com.example.bookstorebackend.security.CustomUserDetailsService
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.config.Customizer
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.crypto.password.NoOpPasswordEncoder
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.security.web.SecurityFilterChain

@Configuration
class SecurityConfig(

    private val customUserDetailsService: CustomUserDetailsService

) {

    @Bean
    fun securityFilterChain(
        http: HttpSecurity
    ): SecurityFilterChain {

        http
            .csrf {
                it.disable()
            }

            .cors(Customizer.withDefaults())

            .userDetailsService(customUserDetailsService)

            .authorizeHttpRequests {

                it.anyRequest().permitAll()

            }

        return http.build()

    }

    @Bean
    fun passwordEncoder(): PasswordEncoder {

        return NoOpPasswordEncoder.getInstance()

    }

}