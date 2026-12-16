// The worker was written for Cloudflare, where the database and the image store are handed to it in `c.env`.
// These two functions give Turso and Vercel Blob the same shape, so the worker does not know which host it runs on.

// Turso is SQLite, and so is Cloudflare D1. The SQL stays exactly the same.
export function database(client) {
  const rows = ({ columns, rows }) => rows.map((row) => Object.fromEntries(columns.map((name, i) => [name, row[i]])))
  const statement = (sql, args = []) => ({
    sql,
    args,
    bind: (...values) => statement(sql, values),
    all: async () => ({ results: rows(await client.execute({ sql, args })) }),
    first: async () => rows(await client.execute({ sql, args }))[0] ?? null,
    run: () => client.execute({ sql, args }),
  })
  return {
    prepare: (sql) => statement(sql),
    batch: (list) => client.batch(list.map(({ sql, args }) => ({ sql, args })), 'write'),
  }
}

export function imageStore({ put, get, del }) {
  const path = (key) => `images/${key}`
  return {
    put: (key, bytes, { httpMetadata }) =>
      put(path(key), bytes, { access: 'private', contentType: httpMetadata.contentType, addRandomSuffix: false }),
    get: async (key) => {
      const file = await get(path(key), { access: 'private' })
      return file?.stream ? { body: file.stream, httpMetadata: { contentType: file.blob.contentType } } : null
    },
    delete: (keys) => del(keys.map(path)),
  }
}
