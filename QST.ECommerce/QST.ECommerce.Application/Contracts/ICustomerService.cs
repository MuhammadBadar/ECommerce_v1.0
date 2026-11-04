using QST.ECommerce.Domain.Customers;
using QST.ECommerce.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QST.ECommerce.Application.Contracts
{
    // What to Do ? also called Contract , is a set of rules that a class must follow. It defines the methods and properties that a class must implement, but it does not provide any implementation details. In C#, interfaces are used to define contracts.
    public interface ICustomerService
    {
        int ManageCustomer(Customer customer, DBCommands dbCommand);
        Customer GetCustomerById(int id);

        List<Customer> GetAllCustomers();
    }
}
