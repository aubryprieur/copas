# Activation de Sprockets en premier
activate :sprockets

# Activation des extensions
activate :autoprefixer do |prefix|
  prefix.browsers = "last 2 versions"
end

# Configuration des répertoires
set :css_dir, 'stylesheets'
set :js_dir, 'javascripts'
set :images_dir, 'images'

# Pages spéciales
page '/*.xml', layout: false
page '/*.json', layout: false
page '/*.txt', layout: false
page '/404.html', directory_index: false

# Configuration du site
set :site_url, "https://www.copas.coop"

# Build
configure :build do
  activate :minify_css
  activate :minify_javascript
  activate :asset_hash
  activate :relative_assets
  set :relative_links, true
end

# Déploiement
activate :deploy do |deploy|
  deploy.build_before = true
  deploy.deploy_method = :git
  deploy.branch = 'gh-pages'
end

# Sitemap
# Adresse publique du site : avec « www », car copas.coop redirige vers www.copas.coop (GitHub Pages).
config[:host] = "https://www.copas.coop"
# Exclus du sitemap : fichiers techniques (styles, scripts, images, polices, .txt, .xml, CNAME),
# page d'erreur 404 et page de remerciement du formulaire de contact.
config[:ignore_sitemap_regex] = %r{
  \A/(?:stylesheets|javascripts|images|fonts)/ |
  \.(?:css|js|eot|svg|woff2?|ttf|png|jpg|jpeg|gif|webp|keep|txt|xml)\z |
  \A/(?:404|merci)\.html\z |
  \A/CNAME\z
}x
