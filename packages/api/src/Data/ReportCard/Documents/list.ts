import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'report_card.documents:list';

export type DocumentCollection = ResponseData<operations, 'list_report_cards_documents'>;
export type DocumentExpandedCollection = ResponseDataValuesExpanded<operations, 'list_report_cards_documents'>;

/** List Report Cards: Documents */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_documents'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<DocumentCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_documents'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DocumentExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_report_cards_documents'>): Promise<DocumentCollection|DocumentExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/report_card/documents', {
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
        `Error list of Document at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_report_cards_documents'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as DocumentCollection|DocumentExpandedCollection;
}