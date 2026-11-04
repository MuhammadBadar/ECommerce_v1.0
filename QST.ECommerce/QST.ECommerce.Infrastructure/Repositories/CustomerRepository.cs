using QST.ECommerce.Application.Contracts;
using QST.ECommerce.Domain.Customers;
using QST.ECommerce.Infrastructure.DbContexts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QST.ECommerce.Infrastructure.Repositories
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly CustomerDbContext  _dbContext;
        public CustomerRepository(CustomerDbContext dbContext) // Constructor Injection
        {
            //customerRepository = new CustomerRepository();
            _dbContext = dbContext;
        }
        public int AddCustomer(Customer customer)
        {
            _dbContext.Add(customer);
            return _dbContext.SaveChanges(); //It saves data of Context into DB
        }

        public int UpdateCustomer(Customer customer)
        {
            var fromDB = GetCustomerById(customer.Id); // it will fetch data from Database 
            fromDB.CustomerName = customer.CustomerName;
            fromDB.Cell = customer.Cell;
            int result = _dbContext.SaveChanges();
            return result;

        }

        public Customer GetCustomerById(int id)
        {
            var customer = _dbContext.Customers.FirstOrDefault(d => d.Id == id);
            return customer;
        }

        public List<Customer> GetAllCustomers()
        {
            var list = _dbContext.Customers.ToList();
            return list;
        }
    }
}
