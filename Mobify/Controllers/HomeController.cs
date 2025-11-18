using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Mobify.Data;
using Mobify.Models;

namespace Mobify.Controllers
{
    public class HomeController : Controller
    {
        private MobifyContext db = new MobifyContext();

        public ActionResult Index()
        {
            var products = db.Products.ToList();

            return View(products);
        }

        [HttpGet]
        public ActionResult FilterProducts(List<string> Brands, string Category, List<int> PriceRange, int? Rating)
        {
            IQueryable<Product> products = db.Products.AsQueryable();

            if (Brands != null && Brands.Any())
            {
                products = products.Where(p => Brands.Contains(p.Brand));
            }

            if (!string.IsNullOrEmpty(Category))
            {
                products = products.Where(p => p.Category == Category);
            }

            if (PriceRange != null && PriceRange.Count == 2)
            {
                int minPrice = PriceRange[0];
                int maxPrice = PriceRange[1];

                products = products.Where(p => p.Price >= minPrice && p.Price <= maxPrice);
            }

            if (Rating.HasValue)
            {
                products = products.Where(p => p.Rating >= Rating.Value);
            }

            return PartialView("_ProductList", products.ToList());
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                db.Dispose();
            }
            base.Dispose(disposing);
        }
    }
}