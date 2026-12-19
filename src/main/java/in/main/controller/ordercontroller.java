package in.main.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import in.main.model.Cakeorder;
import in.main.service.orderservice;

@RestController                 // was @Controller
@RequestMapping("/api/orders")  // was /api/order
public class ordercontroller {

    @Autowired
    private orderservice ser;

    @PostMapping
    public Cakeorder create(@RequestBody Cakeorder order) {
        return ser.save(order);
    }

    @GetMapping
    public List<Cakeorder> list() {
        return ser.all();
    }
}