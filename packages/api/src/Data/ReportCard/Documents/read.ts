import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'report_card.documents:read';

export type Document =
  | ResponseData<operations, 'read_report_cards_documents'>
  | ResponseDataValuesExpanded<operations, 'read_report_cards_documents'>;

/** Read Report Cards: Documents */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_documents'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_report_cards_documents'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_documents'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_report_cards_documents'> | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_report_cards_documents'>): Promise<Document | undefined> {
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