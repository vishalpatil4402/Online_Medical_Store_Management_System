package com.itp.Medical_Store.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itp.Medical_Store.model.Medicine;
public interface MedicineRepository extends JpaRepository<Medicine, Integer> {
	 List<Medicine> findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(String nameKeyword, String categoryKeyword);
	 
}

