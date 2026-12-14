export function pageOf<T>(records: T[], requestedPage: number, pageSize: number) {
  const lastPage = Math.max(1, Math.ceil(records.length / pageSize));
  const currentPage = Math.min(Math.max(1, requestedPage), lastPage);
  return {
    data: records.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    meta: {
      current_page: currentPage,
      last_page: lastPage,
      per_page: pageSize,
      total: records.length,
    },
  };
}
