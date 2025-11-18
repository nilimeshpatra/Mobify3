namespace Mobify.Migrations
{
    using System;
    using System.Data.Entity.Migrations;
    
    public partial class RenameTypeToCategory : DbMigration
    {
        public override void Up()
        {
            AddColumn("dbo.Products", "Category", c => c.String());
            DropColumn("dbo.Products", "Type");
            DropColumn("dbo.Products", "ImagePath");
        }
        
        public override void Down()
        {
            AddColumn("dbo.Products", "ImagePath", c => c.String());
            AddColumn("dbo.Products", "Type", c => c.String());
            DropColumn("dbo.Products", "Category");
        }
    }
}
