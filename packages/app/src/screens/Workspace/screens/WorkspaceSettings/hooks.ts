import {
  InfiniteData,
  QueryKey,
  UseInfiniteQueryOptions,
  useInfiniteQuery,
} from '@tanstack/react-query'
import {
  ListWorkspaceAccountsParameters,
  getListWorkspaceAccountsQueryKey,
  useAPIClient,
} from '../../../../generated/reactQuery'
import { Paths } from '../../../../generated/typeDefinitions'

export const useInfiniteListWorkspaceAccounts = (
  parameters: Omit<ListWorkspaceAccountsParameters['queryParams'], 'page'>,
  options?: Omit<
    UseInfiniteQueryOptions<
      Paths.ListWorkspaceAccounts.Responses.$200,
      unknown,
      InfiniteData<Paths.ListWorkspaceAccounts.Responses.$200>,
      Paths.ListWorkspaceAccounts.Responses.$200,
      QueryKey,
      number
    >,
    'queryKey' | 'queryFn' | 'initialPageParam' | 'getNextPageParam'
  >,
) => {
  const apiClient = useAPIClient()
  const queryKey = getListWorkspaceAccountsQueryKey({ queryParams: parameters })

  return useInfiniteQuery<
    Paths.ListWorkspaceAccounts.Responses.$200,
    unknown,
    InfiniteData<Paths.ListWorkspaceAccounts.Responses.$200>,
    QueryKey,
    number
  >({
    queryKey,
    queryFn: async ({ pageParam }) => {
      const response = await apiClient.listWorkspaceAccounts({
        queryParams: {
          ...parameters,
          page: pageParam,
        },
      })

      if (!response.ok) {
        return Promise.reject(response)
      }

      return response.data
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages): number | undefined =>
      lastPage.pagination?.pagesCount > pages.length
        ? pages.length + 1
        : undefined,
    ...options,
  })
}
