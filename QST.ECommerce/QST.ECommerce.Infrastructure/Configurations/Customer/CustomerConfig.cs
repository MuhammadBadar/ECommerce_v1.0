using Microsoft.EntityFrameworkCore;
using Customers = QST.ECommerce.Domain.Customers;

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace QST.ECommerce.Infrastructure.Configurations.Customer
{
    public class CustomerConfig : IEntityTypeConfiguration<Customers.Customer>
    {
        
        public void Configure(EntityTypeBuilder<Customers.Customer> builder)
        {
            builder.ToTable("Customer");
            builder.HasKey(x => x.Id);
            builder.Property(x => x.CustomerName).HasColumnName("CustomerName").IsRequired().HasMaxLength(50);
            //builder.Property(x => x.Email).HasColumnName("Email").IsRequired().HasMaxLength(100);
            builder.Property(x => x.Cell).HasColumnName("Cell").IsRequired().HasMaxLength(15);
        }
    }
}
