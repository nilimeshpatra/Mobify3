using Microsoft.Owin;
using Owin;

[assembly: OwinStartupAttribute(typeof(Mobify.Startup))]
namespace Mobify
{
    public partial class Startup
    {
        public void Configuration(IAppBuilder app)
        {
            ConfigureAuth(app);
        }
    }
}
