using QST.ECommerce.Application.Contracts;
using QST.ECommerce.Domain.Catalogue;
using QST.ECommerce.Domain.Customers;
using QST.ECommerce.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QST.ECommerce.Application.Services
{
    public class CustomerService : ICustomerService
    {
        private readonly ICustomerRepository _customerRepository;
        public CustomerService(ICustomerRepository customerRepo) 
        {
            _customerRepository = customerRepo;
        }

        public int ManageCustomer(Customer customer, DBCommands dbCommand)
        {
            int result = 0;
            if (dbCommand == DBCommands.Insert)
            {
                result = _customerRepository.AddCustomer(customer);
            }
            else if (dbCommand == DBCommands.Update)
            {
                customer.IsActive = true;
                //int UpdateDapartment(Department dept);
                result = _customerRepository.UpdateCustomer(customer);
            }
            else if (dbCommand == DBCommands.Delete)
            {
                customer.IsActive = false;
                result = _customerRepository.UpdateCustomer(customer);
            }
            return result;
        }
        public Customer GetCustomerById(int id)
        {
            return _customerRepository.GetCustomerById(id);
        }
        public List<Customer> GetAllCustomers()
        {
            return _customerRepository.GetAllCustomers();
        }

        
    }
}
