import { useSearchParams } from 'react-router'
import SwaggerUI from '@/components/SwaggerUI'
import { useVersion } from '@/hooks/use-version'

export default function HomeView() {
  const { versions } = useVersion()
  const [searchParams, setSearchParams] = useSearchParams()

  const defaultVersionKey = `${versions[0].version}-${versions[0].type}`
  const versionKey = searchParams.get('version') ?? defaultVersionKey

  const currentVersion =
    versions.find((version) => `${version.version}-${version.type}` === versionKey) || versions[0]

  function setVersionKey(nextVersionKey: string) {
    if (nextVersionKey === versionKey) return

    setSearchParams(
      (params) => {
        const nextParams = new URLSearchParams(params)
        if (nextVersionKey === defaultVersionKey) {
          nextParams.delete('version')
        } else {
          nextParams.set('version', nextVersionKey)
        }
        return nextParams
      },
      { replace: true }
    )
  }

  return (
    <div className="flex relative h-screen flex-col md:flex-row">
      <div className="w-full md:w-64 flex-none sticky top-0 p-2 md:border-r md:overflow-y-auto">
        <h2 className="font-semibold flex items-center gap-1.5">
          <div className="i-system-uicons:versions w-1em h-1em"></div>
          <div>版本</div>
        </h2>
        <select
          id="location"
          name="location"
          className="mt-2 md:hidden block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
          value={versionKey}
          onChange={(event) => setVersionKey(event.target.value)}
        >
          {versions.map((version) => {
            const value = `${version.version}-${version.type}`
            return (
              <option key={value} value={value}>
                {version.displayName}
              </option>
            )
          })}
        </select>
        <fieldset className="mt-4 hidden md:block" aria-label="Versions">
          <div className="space-y-4">
            {versions.map((version) => {
              const value = `${version.version}-${version.type}`
              return (
                <label
                  key={value}
                  className={`relative block border-gray-300 cursor-pointer rounded-lg border bg-white px-6 py-4 shadow-sm focus:outline-none sm:flex sm:justify-between ${
                    value === versionKey ? '!border-indigo-600 ring-1 ring-indigo-600' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="version"
                    value={value}
                    checked={value === versionKey}
                    onChange={() => setVersionKey(value)}
                    className="sr-only"
                  />
                  <span className="flex items-center">
                    <span className="flex flex-col text-sm">
                      <span className="font-medium text-gray-900">Halo {version.displayName}</span>
                    </span>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      </div>
      <div className="min-w-0 h-full flex-1 shrink overflow-auto">
        <SwaggerUI
          key={`${currentVersion.version}-${currentVersion.type}`}
          versionInfo={currentVersion}
        />
      </div>
    </div>
  )
}
