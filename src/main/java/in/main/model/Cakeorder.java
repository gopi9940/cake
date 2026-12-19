package in.main.model;

import jakarta.persistence.Id;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;
@Entity
@Table(name="Cake_orders")
public class Cakeorder {
	 @Id
	 @GeneratedValue(strategy = GenerationType.IDENTITY)
	 private Long id;
	 private String flavour;
	 private int kg;
	 private String birthdayName;
	 private String dob;
	 private int age;
	 private String messageOnCake;
	 private String  customerName;
	 private String phone;
	 private String location;
	 private String pickupDate;
	 private String addons;
	 private int total;
	 public Long getId() {
		 return id;
	 }
	 public void setId(Long id) {
		 this.id = id;
	 }
	 public String getFlavour() {
		 return flavour;
	 }
	 public void setFlavour(String flavour) {
		 this.flavour = flavour;
	 }
	 public int getKg() {
		 return kg;
	 }
	 public void setKg(int kg) {
		 this.kg = kg;
	 }
	 public String getBirthdayName() {
		 return birthdayName;
	 }
	 public void setBirthdayName(String birthdayName) {
		 this.birthdayName = birthdayName;
	 }
	 public String getDob() {
		 return dob;
	 }
	 public void setDob(String dob) {
		 this.dob = dob;
	 }
	 public int getAge() {
		 return age;
	 }
	 public void setAge(int age) {
		 this.age = age;
	 }
	 public String getMessageOnCake() {
		 return messageOnCake;
	 }
	 public void setMessageOnCake(String messageOnCake) {
		 this.messageOnCake = messageOnCake;
	 }
	 public String getCustomerName() {
		 return customerName;
	 }
	 public void setCustomerName(String customerName) {
		 this.customerName = customerName;
	 }
	 public String getPhone() {
		 return phone;
	 }
	 public void setPhone(String phone) {
		 this.phone = phone;
	 }
	 public String getLocation() {
		 return location;
	 }
	 public void setLocation(String location) {
		 this.location = location;
	 }
	 public String getPickupDate() {
		 return pickupDate;
	 }
	 public void setPickupDate(String pickupDate) {
		 this.pickupDate = pickupDate;
	 }
	 public String getAddons() {
		 return addons;
	 }
	 public void setAddons(String addons) {
		 this.addons = addons;
	 }
	 public int getTotal() {
		 return total;
	 }
	 public void setTotal(int total) {
		 this.total = total;
	 }
	
}
