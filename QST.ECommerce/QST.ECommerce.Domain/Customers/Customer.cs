using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QST.ECommerce.Domain.Customers
{
    public class Customer
    {
        public int Id { get; set; }
        public string CustomerName { get; set; }
        public string Cell { get; set; }
        public string Email { get; set; }
        public bool IsActive { get; set; }
    }
}
