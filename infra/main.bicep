// Documenta la infraestructura del portafolio (Azure Static Web Apps, plan Free).
// Úsalo como referencia o para recrear el entorno. NO lo despliegues sobre el recurso existente
// sin antes correr `az deployment group what-if` y revisar el resultado.

@description('Nombre de la Static Web App')
param name string = 'portfolio-edwar'

@description('Región de los metadatos del recurso (Static Web Apps soporta pocas regiones)')
param location string = 'eastus2'

@description('Dominio personalizado (subdominio con CNAME en el proveedor DNS)')
param customDomain string = 'edwar.sibrian.co'

resource site 'Microsoft.Web/staticSites@2023-12-01' = {
  name: name
  location: location
  sku: {
    name: 'Free'
    tier: 'Free'
  }
  properties: {
    // El despliegue lo hace GitHub Actions con el token del recurso;
    // el repositorio se enlaza desde el portal o con `az staticwebapp create --source`.
    stagingEnvironmentPolicy: 'Enabled'
    allowConfigFileUpdates: true
  }
}

resource domain 'Microsoft.Web/staticSites/customDomains@2023-12-01' = {
  parent: site
  name: customDomain
  properties: {
    validationMethod: 'cname-delegation'
  }
}

output defaultHostname string = site.properties.defaultHostname
output customDomainName string = domain.name
