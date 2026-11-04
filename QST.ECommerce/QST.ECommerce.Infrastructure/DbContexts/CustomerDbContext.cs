using Microsoft.EntityFrameworkCore;
using QST.ECommerce.Domain.Catalogue;
using QST.ECommerce.Domain.Customers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QST.ECommerce.Infrastructure.DbContexts
{
    public class CustomerDbContext : DbContext
    {
        public CustomerDbContext(DbContextOptions options) : base(options)
        {
            // Catalog, Ordering, Inventory, Payment, Notification, Shipment
        }

        public CustomerDbContext()
        {
        }

        public DbSet<Customer> Customers => Set<Customer>();
    }
}
