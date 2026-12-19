import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'report_card.documents:read';

export type Document = ResponseData<operations, 'read_report_cards_documents'>;
export type DocumentExpanded = ResponseDataValuesExpanded<operations, 'read_report_cards_documents'>;

/** Read Report Cards: Documents */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_documents'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Document | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_documents'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<DocumentExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_documents'>): Promise<Document|DocumentExpanded|undefined> {
  const { data: body, error } = await client().GET('/report_card/documents/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Document',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_report_cards_documents'>(data, value_lists);
}