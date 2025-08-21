package com.qztics.qzticsapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan("com.qztics.qzticsapp.model") // ← Corectat!
@EnableJpaRepositories("com.qztics.qzticsapp.repositories") // ← Corect!
public class QzticsappApplication {

	public static void main(String[] args) {
		SpringApplication.run(QzticsappApplication.class, args);
	}
}
