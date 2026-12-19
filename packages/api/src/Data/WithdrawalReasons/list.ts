import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'withdrawal_reasons:list';

export type ListWithdrawalReasonCollection = ResponseData<operations, 'list_withdrawal_reasons'>;
export type ListWithdrawalReasonExpandedCollection = ResponseDataValuesExpanded<operations, 'list_withdrawal_reasons'>;

/** List Withdrawal Reasons */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_withdrawal_reasons'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListWithdrawalReasonCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_withdrawal_reasons'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListWithdrawalReasonExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_withdrawal_reasons'>): Promise<ListWithdrawalReasonCollection|ListWithdrawalReasonExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/withdrawal_reasons', {
      params: {
                header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of ListWithdrawalReason at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_withdrawal_reasons'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListWithdrawalReasonCollection|ListWithdrawalReasonExpandedCollection;
}