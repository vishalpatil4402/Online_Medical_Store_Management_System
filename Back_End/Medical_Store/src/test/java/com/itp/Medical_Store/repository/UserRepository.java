package com.itp.Medical_Store.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itp.Medical_Store.model.User;

public interface UserRepository extends JpaRepository<User, Integer> {
	public User findByUsername(String x);
	boolean existsByUsername(String username);
	boolean existsByEmail(String email);
	Optional<User> findByEmail(String email);
}
