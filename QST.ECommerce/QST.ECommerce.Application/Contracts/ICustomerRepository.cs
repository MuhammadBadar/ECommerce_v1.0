using QST.ECommerce.Domain.Customers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QST.ECommerce.Application.Contracts
{
    public interface ICustomerRepository
    {
        int AddCustomer(Customer customer);
        int UpdateCustomer(Customer customer);
        Customer GetCustomerById(int id);
        List<Customer> GetAllCustomers();

    }
}
