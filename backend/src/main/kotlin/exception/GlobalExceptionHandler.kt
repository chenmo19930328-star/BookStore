package com.example.bookstorebackend.exception

import org.slf4j.LoggerFactory
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice

@RestControllerAdvice
class GlobalExceptionHandler {

    private val logger =
        LoggerFactory.getLogger(
            GlobalExceptionHandler::class.java
        )

    @ExceptionHandler(RuntimeException::class)
    fun runtimeException(
        e: RuntimeException
    ): ResponseEntity<String> {

        logger.error(
            "Runtime Exception : {}",
            e.message
        )

        return ResponseEntity(
            e.message,
            HttpStatus.BAD_REQUEST
        )

    }

    @ExceptionHandler(Exception::class)
    fun exception(
        e: Exception
    ): ResponseEntity<String> {

        logger.error(
            "Exception : {}",
            e.message
        )

        return ResponseEntity(
            "System Error",
            HttpStatus.INTERNAL_SERVER_ERROR
        )

    }

}