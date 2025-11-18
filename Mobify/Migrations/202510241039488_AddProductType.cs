namespace Mobify.Migrations
{
    using System;
    using System.Data.Entity.Migrations;
    
    public partial class AddProductType : DbMigration
    {
        public override void Up()
        {
            AddColumn("dbo.Products", "Type", c => c.String());
            AddColumn("dbo.Products", "ImagePath", c => c.String());
            DropColumn("dbo.Products", "ImageUrl");
        }
        
        public override void Down()
        {
            AddColumn("dbo.Products", "ImageUrl", c => c.String());
            DropColumn("dbo.Products", "ImagePath");
            DropColumn("dbo.Products", "Type");
        }
    }
}
