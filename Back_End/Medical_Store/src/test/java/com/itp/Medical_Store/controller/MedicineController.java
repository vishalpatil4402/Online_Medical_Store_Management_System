package com.itp.Medical_Store.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.itp.Medical_Store.model.Medicine;
import com.itp.Medical_Store.service.MedicineService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class MedicineController {

    @Autowired
    private MedicineService medicineService;

    @RequestMapping("/showAllMed")
    public List<Medicine> getAllMedicine() {
        return medicineService.getAllMedicines();
    }

    @GetMapping("/updateMedicineForm/{medid}")
    public Medicine getMedicine(@PathVariable int medid) {
        return medicineService.getMedicine(medid);
    }

    @PostMapping("/addMedicineForm")
    public Medicine addMedicine(@RequestBody Medicine medicine) {
        return medicineService.addMedicine(medicine);
    }

    @PutMapping("/updateMedicineForm")
    public Medicine updateMedicine(@RequestBody Medicine medicine) {
        return medicineService.updateMedicine(medicine.getMedid(), medicine);
    }

    @DeleteMapping("/deleteMedicine/{medid}")
    public String deleteMedicine(@PathVariable int medid) {
        medicineService.deleteMedicine(medid);
        return "Medicine deleted successfully";
    }
    
    @GetMapping("/api/medicine/search")
    public ResponseEntity<List<Medicine>> searchMedicines(@RequestParam("keyword") String keyword) {
        List<Medicine> result = medicineService.searchMedicines(keyword);
        return new ResponseEntity<>(result, HttpStatus.OK);
    }

}
