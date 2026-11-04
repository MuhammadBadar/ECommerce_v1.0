using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using QST.ECommerce.Application.Contracts;
using QST.ECommerce.Domain.Catalogue;
using QST.ECommerce.Domain.Customers;
using QST.ECommerce.Domain.Enums;

namespace QST.ECommerce.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomerController : ControllerBase
    {
        private readonly ILogger<CustomerController> _logger;
        private readonly ICustomerService _customerService;
        public CustomerController(ICustomerService _customerSvc)
        {
            _customerService = _customerSvc;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(new { Message = "Customer API is working!" });
        }

        [HttpPost("AddCustomer")]
        public IActionResult Post(Customer customer)
        {
            // Here you would typically save the customer to a database

            _customerService.ManageCustomer(customer, DBCommands.Insert);
            // Call the service to manage the category based on the dbCommand
            // For example:
            // int result = _categoryService.ManageCageotry(category, dbCommand);
            // return Ok(result);
            //return Ok();
            return Ok(new { Message = "Customer created successfully!", Customer = customer });
        }

        [HttpPost("ModifyCustomer")]
        public IActionResult UpdateCustomer(Customer customer)
        {
            _customerService.ManageCustomer(customer, DBCommands.Update);
            // Call the service to manage the category based on the dbCommand
            // For example:
            // int result = _categoryService.ManageCageotry(category, dbCommand);
            // return Ok(result);
            //return Ok(); // Placeholder response
            return Ok(new { Message = "Customer modified successfully!", Customer = customer });

        }

        [HttpGet("GetCustomerById/{id}")]
        public IActionResult GetCustomerById(int id)
        {
            var customer = _customerService.GetCustomerById(id);
            if (customer == null)
            {
                return NotFound();
            }
            return Ok(customer);
        }

        [HttpGet("GetAllCustomers")]
        public IActionResult GetAllCustomers()
        {
            var customers = _customerService.GetAllCustomers();
            return Ok(customers);
        }
    }
}
