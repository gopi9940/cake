package in.main.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import in.main.model.Cakeorder;
import in.main.repo.orderreppo;

@Service
public class orderservice {
@Autowired
private orderreppo repo;

  public Cakeorder save(Cakeorder order) {
	  
	  return  repo.save(order);
  }
  public List<Cakeorder>all(){
	  return repo.findAll();
  }
}
