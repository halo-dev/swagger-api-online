import { useEffect } from 'react'
import { SwaggerUIBundle, SwaggerUIStandalonePreset } from 'swagger-ui-dist'
import 'swagger-ui-dist/swagger-ui.css'
import type { VersionInfo } from '@/hooks/use-version'

interface SwaggerUIProps {
  versionInfo: VersionInfo
}

export default function SwaggerUI({ versionInfo }: SwaggerUIProps) {
  const { version, type } = versionInfo

  useEffect(() => {
    let cancelled = false

    async function handleRender() {
      const baseDir = type === 'paid' ? 'api-docs-paid' : 'api-docs'

      const urls = [
        {
          url: (await import(`@/assets/${baseDir}/${version}/aggregated.json?url`)).default,
          name: 'Aggregated API V1alpha1'
        },
        {
          url: (await import(`@/assets/${baseDir}/${version}/apis_console.api_v1alpha1.json?url`))
            .default,
          name: 'Console API V1alpha1'
        },
        {
          url: (await import(`@/assets/${baseDir}/${version}/apis_extension.api_v1alpha1.json?url`))
            .default,
          name: 'Extension API V1alpha1'
        },
        {
          url: (await import(`@/assets/${baseDir}/${version}/apis_public.api_v1alpha1.json?url`))
            .default,
          name: 'Public API V1alpha1'
        },
        {
          url: (await import(`@/assets/${baseDir}/${version}/apis_uc.api_v1alpha1.json?url`))
            .default,
          name: 'User-center API V1alpha1'
        }
      ]

      if (cancelled) return

      SwaggerUIBundle({
        urls,
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
        layout: 'StandaloneLayout',
        validatorUrl: ''
      })
    }

    void handleRender()

    return () => {
      cancelled = true
    }
  }, [type, version])

  return <main id="swagger-ui"></main>
}
