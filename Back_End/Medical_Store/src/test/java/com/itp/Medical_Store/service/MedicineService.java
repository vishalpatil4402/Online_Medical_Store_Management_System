package com.itp.Medical_Store.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.itp.Medical_Store.exception.MedicineNotFoundException;
import com.itp.Medical_Store.model.Medicine;
import com.itp.Medical_Store.repository.MedicineRepository;

@Service
public class MedicineService {

    @Autowired
    private MedicineRepository medicineRepository;

    public Medicine addMedicine(Medicine medicine) {
        return medicineRepository.save(medicine);
    }

    public Medicine getMedicine(int medid) {
        return medicineRepository.findById(medid)
                .orElseThrow(() -> new MedicineNotFoundException("Medicine with ID " + medid + " not found."));
    }

    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    public Medicine updateMedicine(int medid, Medicine updatedDetails) {
        Medicine medicine = getMedicine(medid); 
        medicine.setName(updatedDetails.getName());
        medicine.setCategory(updatedDetails.getCategory());
        medicine.setQuantity(updatedDetails.getQuantity());
        medicine.setPrice(updatedDetails.getPrice());
        return medicineRepository.save(medicine);
    }

    public void deleteMedicine(int medid) {
        if (!medicineRepository.existsById(medid)) {
            throw new MedicineNotFoundException("Medicine with ID " + medid + " does not exist.");
        }
        medicineRepository.deleteById(medid);
    }
    
    public List<Medicine> searchMedicines(String keyword) {
        return medicineRepository.findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(keyword, keyword);
    }

}
