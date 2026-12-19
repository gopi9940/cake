package in.main.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import in.main.model.Cakeorder;


public interface orderreppo  extends JpaRepository<Cakeorder,Long>{

}
